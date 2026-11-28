import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { searchDistricts, type TrDistrict } from '../data/trDistricts';
import {
  ROOM_TYPES,
  ROOM_TYPE_LABEL,
  formatPropertyName,
  type PropertyDraft,
} from '../lib/propertyName';

interface PropertyQuickFormProps {
  idPrefix: string;
  value: PropertyDraft;
  onChange: (next: PropertyDraft) => void;
  disabled?: boolean;
}

function DistrictResults({
  id,
  items,
  heading,
  onPick,
}: {
  id: string;
  items: TrDistrict[];
  heading: string;
  onPick: (item: TrDistrict) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="px-3 pt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{heading}</p>
      <ul id={id} role="listbox" aria-label={heading} className="py-1">
        {items.map((item) => (
          <li key={`${item.province}-${item.district}`}>
            <button
              type="button"
              role="option"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => onPick(item)}
              className="flex min-h-[44px] w-full items-center justify-between gap-3 px-3 text-left text-sm hover:bg-emerald-50 focus-visible:bg-emerald-50 focus-visible:outline-none"
            >
              <span className="font-semibold text-[#0B192C]">{item.district}</span>
              <span className="shrink-0 text-xs text-slate-500">{item.province}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PropertyQuickForm({ idPrefix, value, onChange, disabled = false }: PropertyQuickFormProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const results = useMemo(() => searchDistricts(query), [query]);
  const preview = value.district && value.room ? formatPropertyName(value.district, value.room) : '';
  const selectedLabel = value.district ? `${value.province} / ${value.district}` : '';

  const pick = (item: TrDistrict) => {
    onChange({ ...value, province: item.province, district: item.district });
    setQuery('');
    setOpen(false);
  };

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor={`${idPrefix}-district`} className="mb-1.5 block text-xs font-semibold text-[#0B192C]">
          İl / İlçe
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-district`}
            type="text"
            autoComplete="off"
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.preventDefault();
            }}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${idPrefix}-district-list`}
            aria-autocomplete="list"
            disabled={disabled}
            value={open ? query : selectedLabel}
            placeholder="İlçe ara, örn. Beylikdüzü"
            onFocus={() => {
              setOpen(true);
              setQuery('');
            }}
            onBlur={() => setOpen(false)}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3.5 text-base text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:text-sm"
          />
        </div>
        {open && (
          <div
            id={`${idPrefix}-district-list`}
            className="mt-1.5 max-h-52 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            {results.istanbul.length === 0 && results.other.length === 0 ? (
              <p className="px-3 py-3 text-sm text-slate-500">Bu aramayla ilçe bulunamadı.</p>
            ) : (
              <>
                <DistrictResults
                  id={`${idPrefix}-istanbul`}
                  heading="İstanbul"
                  items={results.istanbul}
                  onPick={pick}
                />
                <DistrictResults
                  id={`${idPrefix}-other`}
                  heading={query.trim() ? 'Diğer iller' : ''}
                  items={results.other}
                  onPick={pick}
                />
                {!query.trim() && (
                  <p className="border-t border-slate-100 px-3 py-2 text-xs text-slate-500">
                    Diğer iller için il veya ilçe yazın.
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div>
        <p id={`${idPrefix}-room-label`} className="mb-1.5 text-xs font-semibold text-[#0B192C]">
          Oda tipi
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`${idPrefix}-room-label`}>
          {ROOM_TYPES.map((room) => {
            const selected = value.room === room;
            return (
              <button
                key={room}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                onClick={() => onChange({ ...value, room })}
                className={`min-h-[44px] rounded-xl border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:opacity-60 ${
                  selected
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-white text-[#0B192C] hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {ROOM_TYPE_LABEL[room]}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Mülk adı</p>
        <p className="mt-0.5 text-sm font-bold text-[#0B192C]">
          {preview || 'İlçe ve oda tipi seçilince ad burada oluşur'}
        </p>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-note`} className="mb-1.5 block text-xs font-semibold text-[#0B192C]">
          Site / Apartman Notu <span className="font-medium text-slate-500">(isteğe bağlı)</span>
        </label>
        <input
          id={`${idPrefix}-note`}
          type="text"
          disabled={disabled}
          value={value.note}
          maxLength={80}
          onChange={(event) => onChange({ ...value, note: event.target.value })}
          placeholder="Örn. Yeşil Vadi Sitesi"
          className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-base text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:text-sm"
        />
      </div>
    </div>
  );
}
