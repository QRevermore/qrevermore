/** For file inputs: some systems don't count HEIC among the images. */
export const IMAGE_ACCEPT = 'image/*,.heic,.heif';

/** Whether a dropped or pasted file is an image. Windows gives HEIC photos no type. */
export const isImageFile = ({ name, type }: Pick<File, 'name' | 'type'>): boolean =>
  type.startsWith('image/') || /\.hei[cf]$/i.test(name);
