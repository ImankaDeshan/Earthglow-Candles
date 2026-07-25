import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa'

function SocialIcon({ icon, size = 16 }) {
    switch (icon) {
        case 'facebook':
            return <FaFacebookF size={size} />
        case 'instagram':
            return <FaInstagram size={size} />
        case 'tiktok':
            return <FaTiktok size={size} />
        default:
            return null
    }
}

export default SocialIcon