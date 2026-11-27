import { Link } from 'react-router-dom'

const zdjecia =[{id:1, title:"morskie oko"},{id:2, title:"latarnia"},{id:3, title:"starowka"},]

function GaleriaPage() {
    return(<>
    {zdjecia.map(zdjecie=>{
        <li key={zdjecie.id} className='list-group-item'>
            <Link to={`/zdjecie/${zdjecie.id}`}>{zdjecie.id}</Link>
        </li>
    })}
    
    </>)
}

export default GaleriaPage