function Checkbox({
  checked = false,
  onChange = () => { },
  value = '',
  label = ''
}) {
  return (
    <div className='checkbox__container'>
      <label className='checkbox__label'>
        <span className="checkbox__control"><input
          type="checkbox"
          value={value}
          checked={checked}
          onChange={onChange}
        /><span className="checkbox__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M6 12L10 16L18 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
        {label}
      </label>
    </div>
  )
}


export default Checkbox;