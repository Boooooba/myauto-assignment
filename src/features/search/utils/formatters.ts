import type { SelectedGroup } from '../types/search.types';

export const formatMansQuery = (selections: SelectedGroup[]): string => {
  return selections
    .map((s) => {
      if (s.modelIds.length > 0) {
        return `${s.manId}.${s.modelIds.join('.')}`;
      }
      return s.manId;
    })
    .join('-');
};

// export const formatTimeAgo = (dateString: string): string => {
//   if (!dateString) return '';

//   const date = new Date(dateString);
//   const now = new Date();
//   const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

//   if (diffInSeconds < 3600) {
//     const minutes = Math.floor(diffInSeconds / 60);
//     return `${minutes} წუთის წინ`;
//   }

//   if (diffInSeconds < 86400) {
//     const hours = Math.floor(diffInSeconds / 3600);
//     return `${hours} საათის წინ`;
//   }

//   const days = Math.floor(diffInSeconds / 86400);
//   return `${days} დღის წინ`;
// };

//sakartvelos drostan dasync vistvis
export const formatTimeAgo = (dateString: string): string => {
  if (!dateString) return '';

  const georgianDateIso = dateString.replace(' ', 'T') + '+04:00';
  const date = new Date(georgianDateIso);

  const now = new Date();

  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'ახალი';
  }

  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} წუთის წინ`;
  }

  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} საათის წინ`;
  }

  const days = Math.floor(diffInSeconds / 86400);
  return `${days} დღის წინ`;
};
