 const SelectInput = ({ label, name, value, onChange, options = [], required = false }) => {
    return (
        <div className="mb-4">
                <label htmlFor={name} className="block font-semibold text-green-400">
                    {label}
                </label>
                <select
                name={name}
                className="w-full p-2 border border-green-400 rounded-lg"
                value={value}
                onChange={onChange}>
                    {
                        options.map((option) => (
                            <option key={option.label} value={option.value}>
                                {option.label}
                            </option>
                        ))
                    }
                </select>
            </div>
    )
}


export default SelectInput;