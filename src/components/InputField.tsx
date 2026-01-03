interface InputFieldProps { 
    placeholder?: string; 
    value: string; 
    setValue: (val: string) => void 
}

function InputField({ placeholder, value, setValue }: InputFieldProps) {
  return (
    <input
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
    />
  )
}

export default InputField