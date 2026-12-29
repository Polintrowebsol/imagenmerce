
<div className="space-y-2">
  <p>
    <strong>Image Types:</strong>
  </p>

  <p className="text-xs text-muted-foreground">
    Select multiple image types for each SKU.
  </p>

  <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
    {customImageTypeOptions.map((option, index) => (
      <label
        key={option.value}
        htmlFor={`custom-image-${index}`}
        className="inline-flex cursor-pointer items-center gap-1.5"
      >
        <input
          id={`custom-image-${index}`}
          type="checkbox"
          checked={selectedCustomImageTypes.includes(option.value)}
          onChange={(event) => {
            setSelectedCustomImageTypes((current) =>
              event.target.checked
                ? [...current, option.value]
                : current.filter((item) => item !== option.value)
            );
          }}
          className="h-3.5 w-3.5 shrink-0 cursor-pointer accent-current"
        />

        <span>{option.value}</span>
        <span className="text-xs text-muted-foreground">
          ({option.price})
        </span>
        {index !== customImageTypeOptions.length - 1 && (
          <span className="text-muted-foreground">,</span>
        )}
      </label>
    ))}
  </div>

  <p className="text-xs text-muted-foreground">
    {selectedCustomImageTypes.length} image types selected
  </p>
</div>
