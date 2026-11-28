import type { LandlordProperty } from '../types/kiracimkim';

interface SavedPropertyPickerProps {
  properties: LandlordProperty[];
  selectedId: string;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

function occupancy(property: LandlordProperty): 'active' | 'pending' | 'open' {
  if (property.tenantName) return 'active';
  if (property.rentalId || property.pendingInvite) return 'pending';
  return 'open';
}

export function SavedPropertyPicker({
  properties,
  selectedId,
  onSelect,
  disabled = false,
}: SavedPropertyPickerProps) {
  return (
    <ul className="space-y-2" aria-label="Kayıtlı mülkler">
      {properties.map((property) => {
        const state = occupancy(property);
        const blocked = state !== 'open';
        const selected = !blocked && selectedId === property.id;
        return (
          <li key={property.id}>
            <button
              type="button"
              disabled={disabled || blocked}
              aria-pressed={selected}
              onClick={() => onSelect(property.id)}
              className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed ${
                selected
                  ? 'border-emerald-600 bg-emerald-50'
                  : blocked
                    ? 'border-slate-200 bg-slate-50 text-slate-400'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span className="min-w-0">
                <span className={`block truncate text-sm font-semibold ${blocked ? 'text-slate-500' : 'text-[#0B192C]'}`}>
                  {property.nickname}
                </span>
                <span className="mt-0.5 block truncate text-xs text-slate-500">{property.officialLocation}</span>
              </span>
              {state === 'active' && (
                <span className="shrink-0 rounded-lg bg-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600">
                  (Aktif Kiracı Var)
                </span>
              )}
              {state === 'pending' && (
                <span className="shrink-0 rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-800">
                  (Davet Bekliyor)
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
