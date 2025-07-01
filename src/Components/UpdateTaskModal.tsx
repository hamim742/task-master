import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm, type FieldValues, type SubmitHandler } from 'react-hook-form';
// import { useAppDispatch } from '@/hooks/hooks';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { FaRegEdit, FaSpinner } from 'react-icons/fa';
import { useUpdateTaskMutation } from '@/redux/features/baseApi/baseApi';
import type { ITask } from '@/redux/type';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export function UpdateTaskModal({ task }: { task: ITask }) {
  const [updateTask, { isError, isSuccess, isLoading, isUninitialized }] =
    useUpdateTaskMutation();
  const form = useForm();
  const [singleTask, setSingleTasks] = useState({} as ITask);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (singleTask) {
      form.reset({
        title: singleTask.title,
        description: singleTask.description,
        priority: singleTask.priority,
        dueDate: singleTask.dueDate,
        _id: singleTask._id,
      });
    }
  }, [singleTask, form.reset]);

  const handelUpdatebtn = async (task: ITask) => {
    console.log(task);
    setSingleTasks(task);
  };
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const dat = await updateTask(data);
    console.log(dat);
    if (isError) {
      toast.error('Something went wrong');
    } else if (isSuccess || isUninitialized) {
      toast.success('Task updated successfully');
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button onClick={() => handelUpdatebtn(task)}>
          <FaRegEdit className='text-blue-500 text-xl' />
        </button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Update Task</DialogTitle>
          <DialogDescription>Update a task to your list</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name='title'
              render={({ field }) => (
                <FormItem>
                  <FormLabel> Title</FormLabel>
                  <FormControl>
                    <Input
                      className='mt-2'
                      defaultValue={singleTask.title}
                      {...field}
                      placeholder='Write a title'
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='description'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='mt-6'> Description</FormLabel>
                  <FormControl>
                    <Textarea
                      className='mt-2'
                      defaultValue={singleTask.description}
                      {...field}
                      placeholder='Write a description'
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='priority'
              render={({ field }) => (
                <FormItem className='mt-2'>
                  <FormLabel className='my-2'> Priority</FormLabel>
                  <Select
                    defaultValue={singleTask.priority}
                    onValueChange={field.onChange}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder='Select a priority to display' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value='low'>Low</SelectItem>
                      <SelectItem value='medium'>Medium</SelectItem>
                      <SelectItem value='high'>High</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='dueDate'
              render={({ field }) => (
                <FormItem className='flex flex-col mt-2'>
                  <FormLabel className='my-2'>Due Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          // defaultValue={format(open?.dueDate, 'PPP')}
                          variant={'outline'}
                          className={cn(
                            ' pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a due date</span>
                          )}
                          <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className='w-auto p-0' align='start'>
                      <Calendar
                        mode='single'
                        onSelect={field.onChange}
                        captionLayout='dropdown'
                      />
                    </PopoverContent>
                  </Popover>
                </FormItem>
              )}
            />
            {/* <FormField
              control={form.control}
              name='description'
              render={({field}) => (
                <FormItem>
                  <FormLabel className='mt-6'> Description</FormLabel>
                  <FormControl>
                   <DatePicker/>
                  </FormControl>
                </FormItem>
              )}
            /> */}
            <DialogFooter>
              <Button disabled={isLoading} className='mt-6' type='submit'>
                {isLoading ? (
                  <FaSpinner className='animate-spin' />
                ) : (
                  'Save changes'
                )}
              </Button>
              {/* <Button type='submit'>Update</Button> */}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
