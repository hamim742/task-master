import type { IUser } from '@/redux/type';
import { RiDeleteBin6Line } from 'react-icons/ri';

import toast from 'react-hot-toast';
import { useDeleteUserMutation } from '@/redux/features/baseApi/baseApi';
interface IProps {
  user: IUser;
}
const UserCard = ({ user }: IProps) => {
  const [deleteUser, { isError }] = useDeleteUserMutation();

  const handelDeleteBtn = async (id: string) => {
    console.log(id);
    const res = await deleteUser(id);
    console.log(res);
    if (!isError) {
      toast.success('User deleted successfully');
    } else if (isError) {
      toast.error('Something went wrong');
    }
  };
  return (
    <div className=' mx-auto w-4xl  border p-5 '>
      <div className='flex justify-between items-cente '>
        <div className='flex items-center gap-2'>
          <div>
            <h3 className='font-semibold text-lg'>{user.name}</h3>
          </div>
        </div>
        <div className='flex gap-8 items-center'>
          <RiDeleteBin6Line
            onClick={() => handelDeleteBtn(user._id)}
            className='text-red-500 text-xl'
          />
        </div>
      </div>
      <div className='flex justify-between items-center mt-3'>
        {/* <p className='pl-4'>
          Assign To - {task.assignTo ? assignTo?.name : 'No one'}
        </p> */}
        {/* <p className='pl-4'>Due Date: {date}</p> */}
      </div>
    </div>
  );
};

export default UserCard;
