import {useState} from 'react';
import ProfileImage from "./ProfileImage";
import '../../styles/Profile/EditProfileForm.scss';
import {EditProfileFormProps, OnImageUploaded} from "../../store/types/types";


const EditProfileForm: React.FC<EditProfileFormProps> = ({user, onSave}) => {
    const [formData, setFormData] = useState(user);

    const handleImageUploaded: OnImageUploaded = async (imageUrl: string | null) => {
        setFormData({...formData, profilePic: imageUrl})
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({...formData, [event.target.name]: event.target.value});
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <section className='Profile_Container'>
            <form className='Profile' onSubmit={handleSubmit}>
                <div className='Profile_Image'>
                    <label className='Label_Profile'>Change Profile Image:</label>
                    <ProfileImage onImageUploaded={handleImageUploaded}/>
                </div>
                <div className='Bio_Profile'>
                    <label>
                        Your Bio:
                        <textarea name="bio" value={formData.user_bio} onChange={handleChange}></textarea>
                    </label>
                </div>
                <button className='Submit_Profile' type="submit">Save</button>
            </form>
        </section>

    );
};
export default EditProfileForm;
