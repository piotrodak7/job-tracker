import { useId, useState } from "react";
import type { JobApplication, JobApplicationChanges } from "../types";

interface ApplicationEditFormProps {
  application: JobApplication;
  onSave: (changes: JobApplicationChanges) => void;
  onCancel: () => void;
}

export function ApplicationEditForm({ application, onSave, onCancel}: ApplicationEditFormProps) {
    const id = useId();
    const [company, setCompany] = useState<string>(application.company);
    const [position, setPosition] = useState<string>(application.position);
    const [link, setLink] = useState<string>(application.link ? application.link : '');
    const [salary, setSalary] = useState<string>(application.salary ? application.salary : '')
    const [notes, setNotes] = useState<string>(application.notes ? application.notes : '')


    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (company.trim() === '' || position.trim() === '') {
            return;
        }
        const changes: JobApplicationChanges = {
            company: company.trim(),
            position: position.trim(),
            salary: salary.trim() || undefined,
            link: link.trim() || undefined,
            notes: notes.trim() || undefined,
        };
        onSave(changes);
    }

    return (
        <form onSubmit={handleSubmit}>
            <p>
                <label htmlFor={`${id}-company`}>Company</label>
                <input id={`${id}-company`} type="text" value={company} onChange={
                    (e) => setCompany(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor={`${id}-position`}>Position</label>
                <input id={`${id}-position`} type="text" value={position} onChange={
                    (e) => setPosition(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor={`${id}-link`}>Link</label>
                <input id={`${id}-link`} type="text" value={link} onChange={
                    (e) => setLink(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor={`${id}-salary`}>Salary</label>
                <input id={`${id}-salary`} type="text" value={salary} onChange={
                    (e) => setSalary(e.target.value)
                }
                />
            </p>
            <p>
                <label htmlFor={`${id}-notes`}>Notes</label>
                <textarea id={`${id}-notes`} value={notes} onChange={
                    (e) => setNotes(e.target.value)
                }
                />
            </p>
            <button type="button" onClick={onCancel}>cancel</button>
            <button type="submit">save</button>
        </form>
    );
}