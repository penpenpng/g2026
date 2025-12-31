export const clipboardAvailable = !!navigator.clipboard;

export const copyText = (text: string) => {
  navigator.clipboard.writeText(text);
};
