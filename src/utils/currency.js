export default function formatCurrency(float) {
    return Intl.NumberFormat("da-DK", {
        style: "currency", 
        currency: "DKK"
    })
    .format(float);
}