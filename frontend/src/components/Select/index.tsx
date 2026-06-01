interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps {
    id?: string;
    name?: string;
    label: string;
    visible?: "none" | "true" | "false";
    value: string | number;
    options: SelectOption[];
    placeholder?: string;
    disabled?: boolean;
    error?: string;
    onChange: (value: string) => void;
}

export const Select = ({ id, name, label, visible = "true", value, options, placeholder = 'Selecione uma opção...', disabled = false, error, onChange }: SelectProps) => {
    return (
        <div className="mb-3">
            { visible === "true" && <label htmlFor={id} className="form-label fw-bold text-secondary">{label}</label> }
            <select 
                id={id}
                name={name || id}
                className={`form-select border-2 ${error ? 'is-invalid border-danger' : 'border-light-subtle'}`}
                value={value ?? ''} 
                disabled={disabled} 
                onChange={(e) => onChange(e.target.value)} 
            >
                <option value="" disabled>{placeholder}</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <div className="invalid-feedback fw-bold d-block">{error}</div>}
        </div>
    );
};
