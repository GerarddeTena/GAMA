import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import ProfileImage from "./ProfileImage";
import '../../styles/Profile/EditProfileForm.scss';
const EditProfileForm = ({ user, onSave }) => {
    const [formData, setFormData] = useState(user);
    const handleImageUploaded = async (imageUrl) => {
        setFormData({ ...formData, profilePic: imageUrl });
    };
    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };
    return (_jsx("section", { className: 'Profile_Container', children: _jsxs("form", { className: 'Profile', onSubmit: handleSubmit, children: [_jsxs("div", { className: 'Profile_Image', children: [_jsx("label", { className: 'Label_Profile', children: "Change Profile Image:" }), _jsx(ProfileImage, { onImageUploaded: handleImageUploaded })] }), _jsx("div", { className: 'Bio_Profile', children: _jsxs("label", { children: ["Your Bio:", _jsx("textarea", { name: "bio", value: formData.user_bio, onChange: handleChange })] }) }), _jsx("button", { className: 'Submit_Profile', type: "submit", children: "Save" })] }) }));
};
export default EditProfileForm;
