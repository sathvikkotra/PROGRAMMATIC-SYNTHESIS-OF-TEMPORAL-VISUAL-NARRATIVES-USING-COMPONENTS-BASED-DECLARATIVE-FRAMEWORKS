export type PersonAssets = {
  portrait: string;
  video: string;
};

export const getPersonAssets = (personName: string): PersonAssets => {
  // Convert the name into a safe filename
  const fileName = personName.toLowerCase().replace(/\s+/g, "_");

  return {
    portrait: `/generated/portraits/${fileName}.png`,
    video: `/generated/videos/${fileName}.mp4`,
  };
};
