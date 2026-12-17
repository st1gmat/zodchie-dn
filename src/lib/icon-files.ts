export function isIconFile(id: string) {
  return /^icon-[a-f0-9]{32}-[\p{L}\p{N} _-]{1,40}\.png$/u.test(id);
}
