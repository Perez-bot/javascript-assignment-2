async function getUser () {
    try {
        const res = await fetch ('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error (`HTTP error: ${res.status}`);

        const data = await res.json();
        console.log(data);
        console.log(Math.random());


        const randomIndex = Math.floor (Math.random ()*10);
        
        user = data[randomIndex];
        

        document.getElementById("name").textContent ="Name: " +  user.name;
        document.getElementById("username").textContent ="Username : "  +  user.username;
        document.getElementById("email").textContent ="Email : "  + user.email;
        document.getElementById("phone").textContent ="Phone : " + user.phone;
        document.getElementById("website").textContent = "Website : " +  user.website;
        document.getElementById("company").textContent = "Company : " + user.company.name;
        document.getElementById("address").textContent = "Address : " + user.address.street +"," + user.address.city;

        document.getElementById("avatar").src = "https://i.pravatar.cc/150?img="+ user.id;

       
    } catch (error) {
        console.error("Fetch failed:",error );
    }

}
getUser(); 

 document.getElementById ("loadData").addEventListener("click", getUser);
 document.getElementById("copyEmail").addEventListener("click", function(){
    navigator.clipboard.writeText(user.email);
 });


 document.getElementById("viewMap").addEventListener("click", function() {
    const lat = user.address.geo.lat;
    const lng = user.address.geo.lng;
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
 });