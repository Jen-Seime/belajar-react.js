import useCounterStore from "../../../stores/CounterStore";
import Button from "../../ui/Button";

const Menu = () => {
    const {count} = useCounterStore();
    const {increment} = useCounterStore();
    const {decrement} = useCounterStore();

    return (
        <div>
            <h1>Menu</h1>
            <p>Count: {count}</p>
            <Button onClick={increment}>tambah</Button>
            <Button onClick={decrement}>kurang</Button>
        </div>
    )
}

export default Menu;