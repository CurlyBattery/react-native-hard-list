import { Product } from "@/types/product";
import { StyleSheet, View, Text, TouchableOpacity} from "react-native";

export type ProductItemProps = {
    product: Product;
    onDelete: (id: number) => void;
    onEdit: (product: Product) => void;
}


export default function ProductItem({product, onDelete, onEdit}: ProductItemProps) {
    return (
        <View style={styles.containerProductItem}>
             <Text style={styles.productText}>{product.name} - {product.count} {product.unit}</Text>

            <View style={styles.buttons}>
                <TouchableOpacity
                    style={styles.edit}
                    onPress={() => onEdit(product)}
                >
                    <Text>Редактирировать</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.delete}
                    onPress={() => onDelete(product.id)}
                >
                    <Text>Удалить</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    containerProductItem: {
        display: 'flex',
        flexDirection: 'row',
        padding: 15,
    },
    productText: {
        flex: 1,
        alignSelf: 'center'
    },
    buttons: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20
    },
    edit: {
        padding: 10,
        backgroundColor: 'green',
    },
    delete: {
        padding: 10,
        backgroundColor: 'red'
    }
})