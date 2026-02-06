import myautoLogo from '../../../assets/myautoLogo.jpg';

export const getCarImageUrl = (
  photo: string,
  productId: number,
  photoVer: number
): string => {
  if (!photo || !productId) {
    return myautoLogo;
  }

  return `https://static.my.ge/myauto/photos/${photo}/thumbs/${productId}_1.jpg?v=${photoVer}`;
};
