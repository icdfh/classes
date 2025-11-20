class Product{
    constructor(id, title, price,catogory){
        this.id = id
        this.title = title
        this.price = price
        this.category = catogory
    }
    getFormattedPrice(){
        return
        this.price.toLocalString("ru-RU") + "₸"
    }

}

// Элемент корзины: товар + количество
class CartItem{
    constructor(product, quantity = 1){
        this.product
        this.quantity = quantity
    }
    getTotalPrice(){
        return this.product.price * this.quantity
    }
}

// Класс корзина: будет управлять списком товаров

class Cart{
    constructor(){
        this.items = []
    }
        // Добавляет новый товар
    addProduct(product){
        const existing = this.items.find(item => item.product.id === product.id);
        if(existing){
            existing.quantity++
        }
        else{
            this.items.push(new CartItem(product,1))
        }
    }
        // Минусуем наш элемент
    decreaseProduct(productId){
        const index = this.items.findIndex(item => item.product.id === productId)
        if(index === -1) return
        if(this.items[index].quantity > 1){
            this.items[index].quantity--
        }
        else{
            this.items.splice(index,1)
        }
    }
        // Удаление одного элемента
    removeProduct(productId){
        this.items = this.items.filter(item => item.product.id !== productId)
    }
        // Обычная очистка, полная
    clear(){
        this.items = []
    }
        // Считаем общую ценность всех товаров
    getTotal(){
        return
        this.items.reduce((sum, item) => count + item.quantity, 0)
    }
        // Если массив пустой, возвращает просто длину
    isEmpty(){
        return this.items.length === 0
    }
}
    class ShopUI{
        constructor(products){
            this.products = products
            this.cart = new Cart()
        }
    }