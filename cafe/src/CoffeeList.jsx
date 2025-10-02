import CoffeeCard from './CoffeeCard';

function CoffeeList({ list }) {
    return (

    
        <div className='CoffeeList'>
            {list.map(
                (coffee) => (
                    <CoffeeCard key={coffee.id} name={coffee.name} description={coffee.opis} />
                )
            )}
        </div>
    )
}

export default CoffeeList