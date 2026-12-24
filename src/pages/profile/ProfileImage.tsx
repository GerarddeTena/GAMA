import { useState } from 'react';
import {Loader} from "../../components/Loader";
import {ProfileImageProps} from "../../store/types/types";

const ProfileImage: React.FC<ProfileImageProps> = ({ onImageUploaded}) => {
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files: FileList | null = e.target.files;
        const data = new FormData();
        data.append('file', files![0]);
        data.append('upload_preset', 'gamapreset');
        setLoading(true);
        const res = await fetch(`https://api.cloudinary.com/v1_1/gamacloud/image/upload/`, {
            method: 'POST',
            body: data,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });

        const file = await res.json();
        const originalUrl = file.secure_url;
        const transformedUrl = originalUrl.replace('/upload/', '/upload/w_120,h_120/r_max/');

        setImageUrl(transformedUrl);
        setLoading(false);
        onImageUploaded(transformedUrl);
    };

    return (
        <div>
            <input
                type="file"
                name="file"
                placeholder="Sube una imagen"
                onChange={uploadImage}
            />
            {loading ? (
                <Loader/>
            ) : (
                imageUrl && <img src={imageUrl} alt="Foto de perfil"/>
            )}
        </div>
    );
};



export default ProfileImage;
