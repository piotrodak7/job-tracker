import { useId } from 'react';
import {
  type JobApplication,
  type JobApplicationFormValues,
  JobApplicationFormValuesSchema,
} from '../types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

interface ApplicationEditFormProps {
  application: JobApplication;
  onSave: (changes: JobApplicationFormValues) => void;
  onCancel: () => void;
}

export function ApplicationEditForm({
  application,
  onSave,
  onCancel,
}: ApplicationEditFormProps) {
  const id = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobApplicationFormValues>({
    resolver: zodResolver(JobApplicationFormValuesSchema),
    defaultValues: {
      company: application.company,
      position: application.position,
      link: application.link || '',
      salary: application.salary || '',
      notes: application.notes || '',
    },
  });

  const onSubmit = (values: JobApplicationFormValues) => {
    onSave({
      ...values,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <p>
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          id={`${id}-company`}
          type="text"
          {...register('company')}
          aria-invalid={!!errors.company}
        />
        {errors.company && <span role="alert">{errors.company.message}</span>}
      </p>
      <p>
        <label htmlFor={`${id}-position`}>Position</label>
        <input
          id={`${id}-position`}
          type="text"
          {...register('position')}
          aria-invalid={!!errors.position}
        />
        {errors.position && <span role="alert">{errors.position.message}</span>}
      </p>
      <p>
        <label htmlFor={`${id}-link`}>Link</label>
        <input
          id={`${id}-link`}
          type="text"
          {...register('link')}
          aria-invalid={!!errors.link}
        />
        {errors.link && <span role="alert">{errors.link.message}</span>}
      </p>
      <p>
        <label htmlFor={`${id}-salary`}>Salary</label>
        <input
          id={`${id}-salary`}
          type="text"
          {...register('salary')}
          aria-invalid={!!errors.salary}
        />
        {errors.salary && <span role="alert">{errors.salary.message}</span>}
      </p>
      <p>
        <label htmlFor={`${id}-notes`}>Notes</label>
        <textarea
          id={`${id}-notes`}
          {...register('notes')}
          aria-invalid={!!errors.notes}
        />
        {errors.notes && <span role="alert">{errors.notes.message}</span>}
      </p>
      <button type="button" onClick={() => onCancel()}>
        cancel
      </button>
      <button type="submit">save</button>
    </form>
  );
}
