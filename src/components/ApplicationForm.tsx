import { useState } from "react";
import type { JobApplication } from "../types";

interface ApplicationFormProps {
  onAdd: (application: JobApplication) => void;
}

export function ApplicationForm( { onAdd }: ApplicationFormProps) {
    const [company, setCompany] = useState<string>('');
    const [position, setPosition] = useState<string>('');
    const [link, setLink] = useState<string>('');
    const [salary, setSalary] = useState<string>('');

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (company.trim() === '' || position.trim() === '') {
            return;
        }
        const application: JobApplication = {
            id: crypto.randomUUID(),
            company: company.trim(),
            position: position.trim(),
            stage: 'applied',
            appliedAt: new Date().toISOString().substring(0, 10),
            salary: salary.trim() || undefined,
            link: link.trim() || undefined,
        };
        onAdd(application);
        setCompany('');
        setPosition('');
        setLink('');
        setSalary('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <p>
                <label htmlFor="company">Company</label>
                <input id="company" type="text" value={company} onChange={
                    (e) => setCompany(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor="position">Position</label>
                <input id="position" type="text" value={position} onChange={
                    (e) => setPosition(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor="link">Link</label>
                <input id="link" type="text" value={link} onChange={
                    (e) => setLink(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor="salary">Salary</label>
                <input id="salary" type="text" value={salary} onChange={
                    (e) => setSalary(e.target.value)
                }
                />
            </p>
            <button type="submit">Add</button>
        </form>
    );
}