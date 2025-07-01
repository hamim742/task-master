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
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import {
  useCreateTaskMutation,
  useGetAllUsersQuery,
} from '@/redux/features/baseApi/baseApi';
import toast from 'react-hot-toast';
import { FaSpinner } from 'react-icons/fa';
import type { IUser } from '@/redux/type';
export function AddToTaskModal() {
  const form = useForm();
  const [open, setOpen] = useState(false);
  const [createTask, { isLoading, isError }] = useCreateTaskMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    console.log(data);
    const newTask = {
      ...data,
      isCompleted: false,
      id: uuidv4(),
    };
    const res = await createTask(newTask).unwrap();
    console.log(res);
    if (!isError) {
      toast.success('Task added successfully');
      setOpen(false);
      form.reset();
    } else if (isError) {
      form.reset();
      console.log('error');
      toast.error('Something went wrong');
    }
  };

  const { data: users = [] } = useGetAllUsersQuery(undefined);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline'>Add Task</Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Add Task</DialogTitle>
          <DialogDescription>Add a new task to your list</DialogDescription>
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
                    onValueChange={field.onChange}
                    defaultValue={field.value}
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
              name='assignTo'
              render={({ field }) => (
                <FormItem className='mt-2'>
                  <FormLabel className='my-2'> Assign TO</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder='Select a assign to user' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {users.map((user: IUser) => (
                        <SelectItem key={user._id} value={user._id}>
                          {user.name}
                        </SelectItem>
                      ))}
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
                        selected={field.value}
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
                  '  Save changes'
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
