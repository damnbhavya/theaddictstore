const Radio = ({ checked, 'data-testid': dataTestId }: { checked: boolean, 'data-testid'?: string }) => {
  return (
    <div
      role="radio"
      aria-checked={checked}
      className="relative flex h-5 w-5 items-center justify-center cursor-pointer shrink-0"
      data-testid={dataTestId || 'radio-button'}
    >
      <div
        className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center ${
          checked
            ? "border-bone-white bg-bone-white/10"
            : "border-bone-white/30 bg-transparent group-hover:border-bone-white/60"
        }`}
      >
        {checked && (
          <div className="w-1.5 h-1.5 rounded-full bg-bone-white" />
        )}
      </div>
    </div>
  )
}

export default Radio
