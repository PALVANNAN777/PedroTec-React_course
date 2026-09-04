import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup'
import * as yup from 'yup';

export const Form = () => {


    const schema = yup.object().shape({
        fullname: yup.string().required("Your Full Name is Required"),
        email: yup.string().email().required("Enter Proper Email"),
        age:yup.number().positive().integer().min(18).required("Age is required"),
        password:yup.string().min(4).max(20).required(),
        confirmPassword:yup.string().oneOf([yup.ref("password")],"Passwords Don't Match").required(),

    })

    const { register , handleSubmit , formState : {errors}} = useForm({
        resolver: yupResolver(schema),
    });    

    const onSubmit = (data) => {
        console.log(data);
    }

    return(
        <form onSubmit={handleSubmit(onSubmit)}> 
            <input type='text' placeholder="Enter your name" {...register("fullname")}/>
            <p class = 'errorcolor'>{errors.fullname?.message}</p>
            <input type='text' placeholder="Enter email id" {...register("email")}/>
            <p class = 'errorcolor'>{errors.email?.message}</p>
            <input type='number' placeholder="Age" {...register("age")}/>
            <p class = 'errorcolor'>{errors.age?.message}</p>
            <input type='password' placeholder="Enter Password" {...register("password")}/>
            <p class = 'errorcolor'>{errors.password?.message}</p>
            <input type='password' placeholder="Confirm Password" {...register("confirmPassword")}/>
            <p class = 'errorcolor'>{errors.confirmPassword?.message}</p>
            <input type='submit' />
        </form>
    )
}