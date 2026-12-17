"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";
import { saveUpload, deleteUpload, saveIcon } from "@/lib/uploads";
import {
  verifyPassword,
  createSession,
  destroySession,
  requireAdmin,
} from "@/lib/auth";

// Revalidate the storefront (static "/" and "/catalog") after any content change.
function refreshPublic() {
  revalidatePath("/", "layout");
}

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (await verifyPassword(password)) {
    await createSession();
    redirect("/admin");
  }
  redirect("/admin/login?error=1");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function uploadCategoryIcon(file: File) {
  await requireAdmin();
  if (!(file instanceof File) || !file.size || file.size > 8 * 1024 * 1024) {
    return { error: "Выберите изображение до 8 МБ." };
  }
  try {
    const item = await saveIcon(file);
    revalidatePath("/admin/categories", "layout");
    return { item };
  } catch {
    return { error: "Не удалось загрузить иконку. Проверьте файл или попробуйте PNG." };
  }
}

const categorySchema = z.object({
  title: z.string().trim().min(1, "Укажите название"),
  description: z.string().trim().optional(),
  icon: z.string().trim().optional(),
  iconColor: z.string().trim().optional(),
  parentId: z.string().trim().optional(),
  order: z.coerce.number().int().default(0),
});

function readCategory(formData: FormData) {
  return categorySchema.parse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    icon: formData.get("icon") || undefined,
    iconColor: formData.get("iconColor") || undefined,
    parentId: formData.get("parentId") || undefined,
    order: formData.get("order") || 0,
  });
}

/**
 * Resolve what should happen to a record's background image, from the fields
 * ImageField posts. Returns `undefined` when the image must stay untouched.
 */
async function readImage(formData: FormData): Promise<string | null | undefined> {
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) return saveUpload(file);
  if (formData.get("removeImage") === "on") return null;
  return undefined;
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const data = readCategory(formData);
  const imageUrl = await readImage(formData);
  await prisma.category.create({
    data: {
      slug: slugify(data.title),
      title: data.title,
      description: data.description ?? null,
      icon: data.icon ?? null,
      iconColor: data.iconColor ?? null,
      imageUrl: imageUrl ?? null,
      parentId: data.parentId ?? null,
      order: data.order,
    },
  });
  refreshPublic();
  redirect("/admin/categories");
}

export async function updateCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const data = readCategory(formData);
  const imageUrl = await readImage(formData);
  // Slug is left unchanged on edit so existing URLs keep working.
  // Guard against a category becoming its own parent.
  const parentId = data.parentId && data.parentId !== id ? data.parentId : null;
  const existing = await prisma.category.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  await prisma.category.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description ?? null,
      icon: data.icon ?? null,
      iconColor: data.iconColor ?? null,
      // `undefined` leaves the column alone; null clears it.
      imageUrl,
      parentId,
      order: data.order,
    },
  });
  // Drop the old file only once the row no longer points at it.
  if (imageUrl !== undefined && existing?.imageUrl) {
    await deleteUpload(existing.imageUrl);
  }
  refreshPublic();
  redirect("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const category = await prisma.category.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  await prisma.category.delete({ where: { id } });
  if (category?.imageUrl) await deleteUpload(category.imageUrl);
  refreshPublic();
  redirect("/admin/categories");
}

const productSchema = z.object({
  title: z.string().trim().min(1, "Укажите название"),
  categoryId: z.string().min(1, "Выберите категорию"),
  collectionId: z.string().trim().optional(),
  price: z.coerce.number().int().min(0),
  description: z.string().trim().optional(),
  code: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  article: z.string().trim().optional(),
  inStock: z.boolean(),
  order: z.coerce.number().int().default(0),
});

function readProduct(formData: FormData) {
  return productSchema.parse({
    title: formData.get("title"),
    categoryId: formData.get("categoryId"),
    collectionId: formData.get("collectionId") || undefined,
    price: formData.get("price") || 0,
    description: formData.get("description") || undefined,
    code: formData.get("code") || undefined,
    brand: formData.get("brand") || undefined,
    article: formData.get("article") || undefined,
    inStock: formData.get("inStock") === "on",
    order: formData.get("order") || 0,
  });
}

export async function createProduct(formData: FormData) {
  await requireAdmin();
  const data = readProduct(formData);
  const created = await prisma.product.create({
    data: {
      slug: slugify(data.title),
      title: data.title,
      price: data.price,
      inStock: data.inStock,
      description: data.description ?? null,
      code: data.code ?? null,
      brand: data.brand ?? null,
      article: data.article ?? null,
      order: data.order,
      categoryId: data.categoryId,
      collectionId: data.collectionId || null,
    },
    select: { id: true },
  });
  refreshPublic();
  // Land on the product's edit page so images and characteristics (which need
  // an existing product id) can be added right after creating it.
  redirect(`/admin/products/${created.id}`);
}

export async function updateProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const data = readProduct(formData);
  await prisma.product.update({
    where: { id },
    data: {
      title: data.title,
      price: data.price,
      inStock: data.inStock,
      description: data.description ?? null,
      code: data.code ?? null,
      brand: data.brand ?? null,
      article: data.article ?? null,
      order: data.order,
      categoryId: data.categoryId,
      collectionId: data.collectionId || null,
    },
  });
  refreshPublic();
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.product.delete({ where: { id } });
  refreshPublic();
  redirect("/admin/products");
}

export async function addProductImages(formData: FormData) {
  await requireAdmin();
  const productId = String(formData.get("productId") ?? "");
  if (!productId) return;

  const files = formData
    .getAll("files")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (files.length === 0) return;

  const last = await prisma.productImage.findFirst({
    where: { productId },
    orderBy: { order: "desc" },
    select: { order: true },
  });
  let order = (last?.order ?? -1) + 1;

  for (const file of files) {
    const url = await saveUpload(file);
    await prisma.productImage.create({ data: { url, order, productId } });
    order += 1;
  }

  refreshPublic();
  revalidatePath(`/admin/products/${productId}`);
}

export async function deleteProductImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const image = await prisma.productImage.findUnique({
    where: { id },
    select: { url: true, productId: true },
  });
  if (!image) return;

  await prisma.productImage.delete({ where: { id } });
  await deleteUpload(image.url);

  refreshPublic();
  revalidatePath(`/admin/products/${image.productId}`);
}

// Replace a product's whole characteristics list in one save (called directly
// from the client editor with an array, not FormData).
export async function saveProductAttributes(
  productId: string,
  attributes: { name: string; value: string }[],
) {
  await requireAdmin();
  const rows = attributes
    .map((a) => ({ name: a.name.trim(), value: a.value.trim() }))
    .filter((a) => a.name.length > 0)
    .map((a, index) => ({ ...a, order: index, productId }));

  await prisma.$transaction([
    prisma.productAttribute.deleteMany({ where: { productId } }),
    ...(rows.length > 0
      ? [prisma.productAttribute.createMany({ data: rows })]
      : []),
  ]);

  refreshPublic();
  revalidatePath(`/admin/products/${productId}`);
}

// Replace a category's characteristic template (list of attribute names).
export async function saveCategoryTemplate(categoryId: string, names: string[]) {
  await requireAdmin();
  const rows = names
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name, index) => ({ name, order: index, categoryId }));

  await prisma.$transaction([
    prisma.categoryAttribute.deleteMany({ where: { categoryId } }),
    ...(rows.length > 0
      ? [prisma.categoryAttribute.createMany({ data: rows })]
      : []),
  ]);

  revalidatePath(`/admin/categories/${categoryId}`);
}

// --- Collections (tile groups) ---------------------------------------------

const collectionSchema = z.object({
  title: z.string().trim().min(1, "Укажите название"),
  description: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  order: z.coerce.number().int().default(0),
});

function readCollection(formData: FormData) {
  return collectionSchema.parse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    brand: formData.get("brand") || undefined,
    order: formData.get("order") || 0,
  });
}

async function uniqueCollectionSlug(title: string): Promise<string> {
  const base = slugify(title) || "kollekciya";
  let slug = base;
  let n = 2;
  while (await prisma.collection.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${base}-${n++}`;
  }
  return slug;
}

export async function createCollection(formData: FormData) {
  await requireAdmin();
  const data = readCollection(formData);
  // New collections belong to the плитка category (where collections are shown).
  const plitka = await prisma.category.findUnique({
    where: { slug: "plitka" },
    select: { id: true },
  });
  const created = await prisma.collection.create({
    data: {
      slug: await uniqueCollectionSlug(data.title),
      title: data.title,
      description: data.description ?? null,
      brand: data.brand ?? null,
      order: data.order,
      categoryId: plitka?.id ?? null,
    },
    select: { id: true },
  });
  refreshPublic();
  redirect(`/admin/collections/${created.id}`);
}

export async function updateCollection(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const data = readCollection(formData);
  await prisma.collection.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description ?? null,
      brand: data.brand ?? null,
      order: data.order,
    },
  });
  refreshPublic();
  redirect("/admin/collections");
}

export async function deleteCollection(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const collection = await prisma.collection.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  // Products keep existing; their collectionId is set null by the FK.
  await prisma.collection.delete({ where: { id } });
  if (collection?.imageUrl) await deleteUpload(collection.imageUrl);
  refreshPublic();
  redirect("/admin/collections");
}

export async function setCollectionImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const file = formData.get("file");
  if (!id || !(file instanceof File) || file.size === 0) return;

  const existing = await prisma.collection.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  const url = await saveUpload(file);
  await prisma.collection.update({ where: { id }, data: { imageUrl: url } });
  if (existing?.imageUrl) await deleteUpload(existing.imageUrl);

  refreshPublic();
  revalidatePath(`/admin/collections/${id}`);
}

export async function removeCollectionImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const collection = await prisma.collection.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  if (!collection?.imageUrl) return;

  await prisma.collection.update({ where: { id }, data: { imageUrl: null } });
  await deleteUpload(collection.imageUrl);

  refreshPublic();
  revalidatePath(`/admin/collections/${id}`);
}

// Make an image the primary (first) one by renumbering order within the product.
export async function makeProductImagePrimary(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const image = await prisma.productImage.findUnique({
    where: { id },
    select: { productId: true },
  });
  if (!image) return;

  const images = await prisma.productImage.findMany({
    where: { productId: image.productId },
    orderBy: { order: "asc" },
    select: { id: true },
  });
  const ordered = [id, ...images.map((i) => i.id).filter((other) => other !== id)];

  await prisma.$transaction(
    ordered.map((imageId, index) =>
      prisma.productImage.update({ where: { id: imageId }, data: { order: index } }),
    ),
  );

  refreshPublic();
  revalidatePath(`/admin/products/${image.productId}`);
}
