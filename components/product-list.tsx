import {Product} from "@/types/product";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Button, FlatList, StyleSheet, TextInput, View} from 'react-native';
import ProductItem from "@/components/product-item";

export default  function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);

    const [name, setName] = useState('');
    const [count, setCount] = useState('');
    const [unit, setUnit] = useState('');

    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        const loadProducts = async () => {
            const savedProducts = await AsyncStorage.getItem('products');
            if(savedProducts) {
                setProducts(JSON.parse(savedProducts));
            }
        }

        loadProducts();
    }, [])

    useEffect(() => {
        const savedProducts = async () => {
            await AsyncStorage.setItem('products', JSON.stringify(products));
        }

        savedProducts();
    }, [products])

    const addProduct = async () => {
        if(name.trim() === '' || count.trim() === '' || unit.trim() === '') return;

        const newProduct: Product = {
            id: Date.now(),
            name,
            count: Number(count),
            unit
        };

        setProducts((prev: Product[]) => [...prev, newProduct]);
        setName('');
        setCount('');
        setUnit('');
    };

    const deleteProduct = (id: number) => {
        setProducts((prev: Product[]) => prev.filter(item => item.id !== id));
    };

    const startEditing = (product: Product) => {
        setEditingId(product.id);
        setName(product.name);
        setCount(product.count.toString());
        setUnit(product.unit);
    };

    const saveEditing = () => {
        if(name.trim() === '' || count.trim() === '' || unit.trim() === '') return;

        setProducts((prev: Product[]) => prev.map((product: Product) =>
        product.id === editingId
        ? {
            ...product,
            name,
            count: Number(count),
            unit,
            }
            : product))

        setName('');
        setCount('');
        setUnit('');
        setEditingId(null);
    };

    return (
        <View style={styles.containerProductList}>
            <View style={styles.createForm}>
                <TextInput
                    style={styles.productItem}
                    value={name}
                    onChangeText={setName}
                    placeholder={'Название'}
                />
                <TextInput
                    style={styles.productItem}
                    value={count}
                    onChangeText={setCount}
                    placeholder={'Количество'}
                    keyboardType={'numeric'}
                />
                <TextInput
                    style={styles.productItem}
                    value={unit}
                    onChangeText={setUnit}
                    placeholder={'Ед'}
                />
                <Button
                    title={'Сохранить'}
                    onPress={editingId ? saveEditing : addProduct}
                    disabled={!name.trim() || !count.trim() || !unit.trim()}
                />
            </View>

            <FlatList
                style={styles.productList}
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <ProductItem
                        product={item}
                        onDelete={deleteProduct}
                        onEdit={startEditing}
                    />
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    containerProductList: {
        display: 'flex',
        flexDirection: 'column',
        padding: 15,
        gap: 20,
        backgroundColor: '#a2a2a2',
        height: '100%',
    },
    createForm: {
        display: 'flex',
        flexDirection: 'row',
        width: '100%'
    },
    productList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
    },
    productItem: {
        padding: 10,
        color: 'white',
        borderColor: 'white',
        borderWidth: 2
    }
})