function CategoryProducts() {
  return (
    <>
      <nav aria-label="Product Categories" className="w-full py-gutter-md">
        <div className="max-w-[1140px] mx-auto px-gutter-lg">
          <div className="rounded-xl bg-light-surface border border-light-outline-variant/60 shadow-sm px-gutter-lg py-3 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 grid grid-cols-2 sm:grid-cols-5 items-center gap-2">
                <button
                  type="button"
                  aria-pressed="false"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    devices
                  </span>
                  <span className="truncate" data-design-text-token="label-lg">
                    Electronics
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    directions_car
                  </span>
                  <span className="truncate" data-design-text-token="label-lg">
                    Vehicles
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    chair
                  </span>
                  <span className="truncate" data-design-text-token="label-lg">
                    Home &amp; Living
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    checkroom
                  </span>
                  <span className="truncate" data-design-text-token="label-lg">
                    Fashion
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    spa
                  </span>
                  <span className="truncate" data-design-text-token="label-lg">
                    Beauty &amp; Health
                  </span>
                </button>
              </div>
              <div className="flex items-center gap-2 pl-4 border-l border-light-outline-variant/60 shrink-0">
                <button
                  type="button"
                  aria-label="Show next 5 categories"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container-low hover:bg-light-secondary-container text-light-on-surface font-label text-label-sm border border-light-outline-variant/70 transition-colors duration-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    refresh
                  </span>
                  <span data-design-text-token="label-sm">Next 5</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      ;
    </>
  );
}
export default CategoryProducts;
