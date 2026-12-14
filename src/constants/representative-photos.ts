/**
 * Temsilci adı → fotoğraf yolu eşleştirmesi.
 * Fotoğraflar `public/images/` altında.
 * Eşleştirme ismin herhangi bir parçasına göre yapılır (büyük/küçük harf duyarsız).
 */
const namePhotoMap: Record<string, string> = {
  'tolga': 'images/tolga.jpg',
  'hüseyin': 'images/huseyin.jpg',
  'onur': 'images/onur.jpg',
  'dilşad': 'images/dilsad.jpg',
  'izel': 'images/izel-atac.jpg',
  'ataç': 'images/izel-atac.jpg',
}

const profileFiles = Object.keys(import.meta.glob('/public/images/{melike,sena,basak,iremnur}.{jpg,jpeg,png,webp}'))
for (const path of profileFiles) {
  const file = path.slice('/public/'.length)
  const key = file.slice('images/'.length, file.lastIndexOf('.'))
  namePhotoMap[key] = file
  if (key === 'iremnur') {
    namePhotoMap['irem'] = file
    namePhotoMap['ırem'] = file
    namePhotoMap['ıremnur'] = file
  }
  if (key === 'basak') namePhotoMap['başak'] = file
  if (key === 'melike') namePhotoMap['melıke'] = file
}

const base = import.meta.env.BASE_URL ?? '/'

function resolvePhotoUrl(relativePath: string): string {
  return `${base}${relativePath}`
}

export function getRepresentativePhoto(name: string): string | undefined {
  if (!name) return undefined
  const parts = name.toLocaleLowerCase('tr-TR').split(/\s+/)
  for (const part of parts) {
    const match = namePhotoMap[part]
    if (match) return resolvePhotoUrl(match)
  }
  return undefined
}
