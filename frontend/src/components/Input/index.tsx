interface InputProps {
    id?: string;
    name?: string;
    label: string;
    visible?: "none" | "true" | "false";
    type: 'text' | 'number' | 'email' | 'password' | 'date';
    value: string | number;
    placeholder?: string;
    disabled?: boolean;
    error?: string;
    onChange: (value: string) => void;
    readOnly?: boolean;
}

export const Input = ({ id, name, label, visible = "true", type, value, placeholder = '', disabled = false, error, onChange, readOnly = false }: InputProps) => {
    return (
        <div className="mb-3">
            { visible === "true" && <label htmlFor={id} className="form-label fw-bold text-secondary">{label}</label> }
            <input 
                id={id}
                name={name || id}
                type={type} 
                className={`form-control border-2 ${error ? 'is-invalid border-danger' : 'border-light-subtle'}`}
                value={value} 
                placeholder={placeholder} 
                disabled={disabled} 
                readOnly={readOnly}
                onChange={(e) => onChange(e.target.value)} 
            />
            {error && <div className="invalid-feedback fw-bold d-block">{error}</div>}
        </div>
    );
};
