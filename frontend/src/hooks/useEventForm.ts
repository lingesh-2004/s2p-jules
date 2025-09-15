import { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';

type EventType = "Webinar" | "Workshop" | "Bootcamp" | "Hackathon" | "Internship";

interface EventForm {
  eventType: EventType;
  eventTitle: string;
  hostMentor: string;
  startDate: string;
  startTime: string;
  startPeriod: 'AM' | 'PM';
  endTime: string;
  endPeriod: 'AM' | 'PM';
  durationMonths: string;
  durationWeeks: string;
  maxParticipants: string;
  description: string;
  targetAudience: string;
  requirements: string;
  featured: boolean;
  certificate: boolean;
  eventLink: string;
}

interface UseEventFormProps {
  initialState?: Partial<EventForm>;
  onSubmit: (data: Partial<EventForm>) => Promise<void>;
}

export const useEventForm = ({ initialState, onSubmit }: UseEventFormProps) => {
  const { user } = useUser();
  const [form, setForm] = useState<EventForm>({
    eventType: 'Webinar',
    eventTitle: '',
    hostMentor: user?.name || '',
    startDate: '',
    startTime: '',
    startPeriod: 'AM',
    endTime: '',
    endPeriod: 'AM',
    durationMonths: '',
    durationWeeks: '',
    maxParticipants: '',
    description: '',
    targetAudience: '',
    requirements: '',
    featured: false,
    certificate: false,
    eventLink: '',
    ...initialState,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EventForm, string>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const validateField = (name: keyof EventForm, value: any) => {
    let error = '';
    switch (name) {
      case 'eventTitle':
        if (!value) error = 'Event title is required.';
        break;
      case 'hostMentor':
        if (!value) error = 'Host mentor is required.';
        break;
      case 'startDate':
        if (!value) {
          error = 'Start date is required.';
        } else if (new Date(value) < new Date(new Date().toDateString())) {
            error = 'Start date cannot be in the past.';
        }
        break;
      case 'startTime':
        if (!value) {
            error = 'Start time is required.';
        } else if (!/^(0[1-9]|1[0-2]):[0-5][0-9]$/.test(value)) {
            error = 'Time must be in HH:MM format (01:00-12:59).';
        }
        break;
      case 'endTime':
        if (!value) {
            error = 'End time is required.';
        } else if (!/^(0[1-9]|1[0-2]):[0-5][0-9]$/.test(value)) {
            error = 'Time must be in HH:MM format (01:00-12:59).';
        } else if (form.startDate && form.startTime) {
            const startDateTime = new Date(`${form.startDate} ${form.startTime} ${form.startPeriod}`);
            const endDateTime = new Date(`${form.startDate} ${value} ${form.endPeriod}`);
            if (endDateTime <= startDateTime) {
                error = 'End time must be after start time.';
            }
        }
        break;
      case 'maxParticipants':
        if (!value) error = 'Max participants is required.';
        break;
      case 'description':
        if (!value) error = 'Description is required.';
        break;
      case 'targetAudience':
        if (!value) error = 'Target audience is required.';
        break;
      case 'requirements':
        if (!value) error = 'Requirements are required.';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (name: keyof EventForm, value: any) => {
    setForm(prev => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let tempErrors: Partial<Record<keyof EventForm, string>> = {};
    Object.keys(form).forEach(key => {
        const error = validateField(key as keyof EventForm, form[key as keyof EventForm]);
        if (error) {
            tempErrors[key as keyof EventForm] = error;
        }
    });

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      setLoading(true);
      setSuccess('');
      try {
        await onSubmit(form);
        setSuccess('Event saved successfully!');
        // Reset form if needed, or handle in the component
      } catch (err: any) {
        setErrors({ ...errors, submit: err.message || 'Error saving event' });
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (initialState) {
      setForm(prev => ({ ...prev, ...initialState }));
    }
  }, [initialState]);

  return { form, errors, loading, success, handleChange, handleSubmit, setForm };
};
