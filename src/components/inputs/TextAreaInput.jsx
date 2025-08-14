const TextAreaInput = ({ label, name, value, onChange, placeholder, required = false }) => {
    return (
         <div className="mb-4">
                <label htmlFor={name} className="block font-semibold text-green-400">
                    {label}
                </label>
                <textarea 
                
                name={name}
                className="w-full p-2 border border-green-400 rounded-lg"
                value={value}
                onChange={onChange}
                placeholder={placeholder}>

                </textarea>
            </div>
    );
}

export default TextAreaInput;