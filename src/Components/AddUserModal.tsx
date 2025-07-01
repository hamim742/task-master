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
import { useCreateUserMutation } from '@/redux/features/baseApi/baseApi';
import { useState } from 'react';
import { useForm, type FieldValues, type SubmitHandler } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaSpinner } from 'react-icons/fa';

export function AddUserModal() {
  const form = useForm();
  const [open, setOpen] = useState(false);
  const [createUser, { isLoading }] = useCreateUserMutation();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    console.log(data);
    const res = await createUser(data);
    console.log(res);
    if (res.data) {
      toast.success('User added successfully');
      setOpen(false);
      form.reset();
    }
    if (res.error && 'data' in res.error) {
      form.reset();
      const errorData = res.error.data as { message: string };
      toast.error(`${errorData.message}`);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline'>Add User</Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
          <DialogDescription>Add a new user to your list</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel> Name</FormLabel>
                  <FormControl>
                    <Input
                      className='mt-2'
                      {...field}
                      placeholder='Write a name'
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='mt-4'> Email</FormLabel>
                  <FormControl>
                    <Input
                      className='mt-2'
                      type='email'
                      {...field}
                      placeholder='Write a email'
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button className='mt-6' type='submit'>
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
