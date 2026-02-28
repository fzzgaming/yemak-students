import axios from "axios"
export async function getAllRestaurantsQueryFn() {
    const res = await axios.get("https://api.yemak-test.uz/user/restaurant")
    console.log(res)
    return res
}
export async function getProductsByRestaurantQueryFn(id) {
    const res = await axios.get(`https://api.yemak-test.uz/user/restaurant/product?id=${id}`)
    console.log(res)
    return res.data.data.products
}
export async function getRestaurantQueryFn(id) {
    const res = await axios.get(`https://api.yemak-test.uz/user/restaurant/view?id=${id}`)
    return res.data.data
}
export async function numberLoginQueryFn(number) {
    const res = await axios.get(`https://api.yemak-test.uz/user/auth?phone_number=${number}`)
    return res
}
export async function confirmCodeQueryFn(code, token) {
    const res = await axios.get(`https://api.yemak-test.uz/user/auth/verify?code=${code}`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function refetchCodeQueryFn(token) {
    const res = await axios.get("https://api.yemak-test.uz/user/auth/resend-sms", {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function postNameQueryFn(firstName, lastName, token, date) {
    const res = await axios.post("https://api.yemak-test.uz/user/account/save", {
        "first_name": `${firstName}`,
        "last_name": `${lastName}`,
        "birth_day": `${date}`
    }, 
    {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function getUserData(token) {
    const res = await axios.get("https://api.yemak-test.uz/user/account", {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function logOutProfileQueryFn(token) {
    const res = await axios.get("https://api.yemak-test.uz/user/account/logout", {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function getCardsQueryFn(token) {
    const res = await axios.get("https://api.yemak-test.uz/user/cards", {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function deleteCardQueryFn(token, id) {
    const res = await axios.post(
        `https://api.yemak-test.uz/user/cards/remove?id=${id}`,
        {
            headers: {
                Authorization: `${token}`
            }
        }
    )
    return res
}
export async function addCardQueryFn(token, num, date) {
    const res = await axios.post(
        "https://api.yemak-test.uz/user/cards/add",
        {
            name: null,
            card_number: `${num}`,
            exp_date: `${date}`
        },
        {
            headers: {
                Authorization: `${token}`
            }
        }
    )
    return res
}
export async function verifyCardCodeQueryFn(token, id, code) {
    const res = await axios.get(`https://api.yemak-test.uz/user/cards/verify?id=${id}&code=${code}`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function getVerifyCardCodeAgainQueryFn(token, id) {
    const res = await axios.get(`https://api.yemak-test.uz/user/cards/verify?id=${id}`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function getProductsInBasketQueryFn(token) {
    const res = await axios.get("https://api.yemak-test.uz/user/basket", {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function setProductCount(token, id, count) {
    const res = await axios.get(`https://api.yemak-test.uz/user/basket/set-product-count?id=${id}&count=${count}`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function deleteProduct(token, id) {
    const res = await axios.get(`https://api.yemak-test.uz/user/basket/remove-product?id=${id}`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function clearBasketQueryFn(token,) {
    const res = await axios.get(`https://api.yemak-test.uz/user/basket/clear`, {
        headers: {
            Authorization: `${token}`
        }
    })
    return res
}
export async function addProduct(token, id, count) {
    const res = await axios.post(`https://api.yemak-test.uz/user/basket/add-product`,
        [
            {
                product_id: id,
                amount: count
            }
        ],
        {
            headers: {
                Authorization: `${token}`
            }
        })
    return res
}