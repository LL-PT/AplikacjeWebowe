import { useParams, useNavigate } from 'react-router-dom'

const zdjecia =[{id:1, title:"morskie oko"},{id:2, title:"latarnia"},{id:3, title:"starowka"},]
function ZdjeciePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { zdjecia, isLoading, error } = useZdjecia()

    return(<>

    
    
    </>)
}

export default ZdjeciePage