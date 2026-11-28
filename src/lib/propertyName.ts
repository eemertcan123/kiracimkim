export const ROOM_TYPES = ['1+0', '1+1', '2+1', '3+1', '4+1+', 'mustakil'] as const;

export type RoomType = (typeof ROOM_TYPES)[number];

export const ROOM_TYPE_LABEL: Record<RoomType, string> = {
  '1+0': '1+0',
  '1+1': '1+1',
  '2+1': '2+1',
  '3+1': '3+1',
  '4+1+': '4+1+',
  mustakil: 'Müstakil / Villa',
};

export interface PropertyDraft {
  province: string;
  district: string;
  room: RoomType | null;
  note: string;
}

export const EMPTY_PROPERTY_DRAFT: PropertyDraft = {
  province: '',
  district: '',
  room: null,
  note: '',
};

export function formatPropertyName(district: string, room: RoomType): string {
  if (room === 'mustakil') return `${district} • Müstakil / Villa`;
  return `${district} • ${room} Daire`;
}

/** Location stored in the existing properties.district column. The optional note rides along so no new column is required. */
export function formatPropertyLocation(province: string, district: string, note: string): string {
  const base = province ? `${province} / ${district}` : district;
  const trimmed = note.trim().replace(/\s+/g, ' ');
  return trimmed ? `${base} · ${trimmed}` : base;
}

export function propertyFromDraft(draft: PropertyDraft): { title: string; location: string } | null {
  if (!draft.district || !draft.room) return null;
  return {
    title: formatPropertyName(draft.district, draft.room),
    location: formatPropertyLocation(draft.province, draft.district, draft.note),
  };
}
