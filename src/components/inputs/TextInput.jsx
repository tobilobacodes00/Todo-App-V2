const TextInput = ({ label, name, value, onChange, required = false }) => {
    return (
        <div className='mb-4'>
            <label 
            htmlFor={name}
            className='block font-semibold  text-green-400'>
                {label}
            </label>
            <input 
            name={name}
            type="text"
            className='w-full p-2 border border-green-400 rounded-lg'
            value={value}
            onChange={onChange}
            required={required}
            />
        </div>
    )
}

export default TextInput;