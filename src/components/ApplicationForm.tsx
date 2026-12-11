import {
  type JobApplicationFormValues,
  type JobApplication,
  JobApplicationFormValuesSchema,
} from '../types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

interface ApplicationFormProps {
  onAdd: (application: JobApplication) => void;
}

export function ApplicationForm({ onAdd }: ApplicationFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JobApplicationFormValues>({
    resolver: zodResolver(JobApplicationFormValuesSchema),
    defaultValues: {
      company: '',
      position: '',
      link: '',
      salary: '',
    },
  });

  const onSubmit = (values: JobApplicationFormValues) => {
    onAdd({
      ...values,
      id: crypto.randomUUID(),
      stage: 'applied',
      appliedAt: new Date().toISOString().substring(0, 10),
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <p>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          {...register('company')}
          aria-invalid={!!errors.company}
        />
        {errors.company && <span role="alert">{errors.company.message}</span>}
      </p>
      <p>
        <label htmlFor="position">Position</label>
        <input
          id="position"
          type="text"
          {...register('position')}
          aria-invalid={!!errors.position}
        />
        {errors.position && <span role="alert">{errors.position.message}</span>}
      </p>
      <p>
        <label htmlFor="link">Link</label>
        <input
          id="link"
          type="text"
          {...register('link')}
          aria-invalid={!!errors.link}
        />
        {errors.link && <span role="alert">{errors.link.message}</span>}
      </p>
      <p>
        <label htmlFor="salary">Salary</label>
        <input
          id="salary"
          type="text"
          {...register('salary')}
          aria-invalid={!!errors.salary}
        />
        {errors.salary && <span role="alert">{errors.salary.message}</span>}
      </p>
      <button type="submit">Add</button>
    </form>
  );
}
