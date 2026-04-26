document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const phone = document.querySelector("input[type='tel']").value;
    const address = document.querySelector("textarea").value;

    if(name === "" || phone === "" || address === "") {
        alert("Please fill all details!");
        return;
    }

    const whatsappNumber = "+917542968959"; // apna number daal

    const message = `New Order:%0AProduct: Awesome Product%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}`;

    const url = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(url, "_blank");
});