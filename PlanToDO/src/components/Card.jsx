function Card(props) {
    return (
        
            <div style={{backgroundColor:props.bgColor}} className='flex flex-col p-8 rounded-lg gap-2 flex-grow '>
                <h1 style={{color:props.titlebgcolor}} className='font-bold text-2xl'>{props.title}</h1>
                <h2 className='text-xl'>{props.subtitle}</h2>
                <p className='text-gray-400 font-semibold'>{props.desc}</p>
            </div>
            
        
    )
}

export default Card;