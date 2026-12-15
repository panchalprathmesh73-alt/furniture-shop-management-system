
const cl = console.log;


const furnitureForm = document.getElementById('furnitureForm');

const fnameControl = document.getElementById('fname');
const categoryControl = document.getElementById('category');
const priceControl = document.getElementById('price');
const quantityControl = document.getElementById('quantity');
const brandControl = document.getElementById('brand');
const imageControl = document.getElementById('image');
const descriptionControl = document.getElementById('description');

const imagePreview = document.getElementById('imagePreview');

const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');

const furnitureContainer = document.getElementById('furnitureContainer');

const STORAGE_KEY = 'FurnitureArr';


const FurnitureArr = [
    {
        fid: 101,
        fname: "Modern Sofa",
        category: "Sofa",
        price: 25000,
        quantity: 5,
        brand: "Woodland",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
        description: "Comfortable modern sofa"
    },
    {
        fid: 102,
        fname: "Wooden Chair",
        category: "Chair",
        price: 5000,
        quantity: 10,
        brand: "Royal",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
        description: "Premium wooden chair"
    },
    {
        fid: 103,
        fname: "Dining Table",
        category: "Table",
        price: 15000,
        quantity: 8,
        brand: "Furniture House",
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600",
        description: "Modern dining table"
    },
    {
        fid: 104,
        fname: "King Size Bed",
        category: "Bed",
        price: 35000,
        quantity: 4,
        brand: "Dream Home",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
        description: "Luxury bedroom bed"
    },
    {
        fid: 105,
        fname: "Wooden Cupboard",
        category: "Cupboard",
        price: 18000,
        quantity: 6,
        brand: "Classic",
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600",
        description: "Spacious wooden cupboard"
    },
    {
        fid: 106,
        fname: "Office Chair",
        category: "Chair",
        price: 7500,
        quantity: 12,
        brand: "Comfort",
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600",
        description: "Comfortable office chair"
    },
    {
        fid: 107,
        fname: "Coffee Table",
        category: "Table",
        price: 6500,
        quantity: 7,
        brand: "Urban",
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
        description: "Stylish coffee table"
    },
    {
        fid: 108,
        fname: "Luxury Sofa",
        category: "Sofa",
        price: 42000,
        quantity: 3,
        brand: "Royal Home",
        image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600",
        description: "Premium luxury sofa"
    },
    {
        fid: 109,
        fname: "Bedroom Furniture",
        category: "Bed",
        price: 30000,
        quantity: 5,
        brand: "Dream World",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
        description: "Modern bedroom furniture"
    },
    {
        fid: 110,
        fname: "Wooden Table",
        category: "Table",
        price: 12000,
        quantity: 9,
        brand: "Wood Craft",
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
        description: "Beautiful wooden table"
    }
];



let furnitureList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || FurnitureArr;

let editId = null;


const saveToLocalStorage = () => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(furnitureList)
    );
};


function resetForm() {

    furnitureForm.reset();

    editId = null;

    submitBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');

   }


function createTable(Arr){
 let result = '';

    Arr.forEach((furniture) =>{

        result += `
            <div class="col-md-6 mb-4">

                <div class="card furniture-card shadow-sm">

                    <img src="${furniture.image}"
                        class="furniture-img"
                        alt="${furniture.fname}"
                        onerror="this.src='https://placehold.co/600x350?text=Furniture'">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${furniture.fname}
                        </h5>

                        <p><strong>Category:</strong> ${furniture.category}</p>

                        <p><strong>Price:</strong> ₹${furniture.price}</p>

                        <p><strong>Quantity:</strong> ${furniture.quantity}</p>

                        <p><strong>Brand:</strong> ${furniture.brand}</p>

                        <p><strong>Description:</strong>
                            ${furniture.description || 'No description'}
                        </p>

                        <button class="btn btn-info"
                            onclick="onEdit(${furniture.fid})">
                            Edit
                        </button>

                        <button class="btn btn-danger"
                            onclick="onDelete(${furniture.fid})">
                            Delete
                        </button>

                    </div>

                </div>

            </div>
        `;

    })

    furnitureContainer.innerHTML = result;

}
createTable(furnitureList);


function onhandleadd(fur){
    fur.preventDefault();

    
    const newFurniture = {
        fid: Date.now(),
        fname: fnameControl.value.trim(),
        category: categoryControl.value,
        price: Number(priceControl.value),
        quantity: Number(quantityControl.value),
        brand: brandControl.value.trim(),
        image: imageControl.value.trim(),
        description: descriptionControl.value.trim()
    };

    furnitureList.push(newFurniture);

    saveToLocalStorage();

    createTable(furnitureList);

    resetForm();

    Swal.fire({
        title: 'Success!',
        text: 'Furniture added successfully!',
        icon: 'success'
    });
}


function onEdit(fid) {

    editId = fid;

    
    furnitureForm.setAttribute('edit-id', fid);

    let editObj = furnitureList.find(
        furniture => furniture.fid === fid
    );

    if (!editObj) return;

    fnameControl.value = editObj.fname;
    categoryControl.value = editObj.category;
    priceControl.value = editObj.price;
    quantityControl.value = editObj.quantity;
    brandControl.value = editObj.brand;
    imageControl.value = editObj.image;
    descriptionControl.value = editObj.description;

    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}


function onhandleup() {

    if (!furnitureForm.reportValidity()) return;

    
    let update_ID = Number(furnitureForm.getAttribute('edit-id'));

    
    let getindex = furnitureList.findIndex(
        f => f.fid === update_ID
    );

    if (getindex === -1) return;

    
    let updateObj = {

        fid: update_ID,
        fname: fnameControl.value.trim(),
        category: categoryControl.value,
        price: Number(priceControl.value),
        quantity: Number(quantityControl.value),
        brand: brandControl.value.trim(),
        image: imageControl.value.trim(),
        description: descriptionControl.value.trim()

    };

    
    furnitureList[getindex] = updateObj;

    
    saveToLocalStorage();

    
    createTable(furnitureList);

    
    furnitureForm.removeAttribute('edit-id');

    
    resetForm();

    Swal.fire({
        title: 'Updated!',
        text: 'Furniture updated successfully!',
        icon: 'success'
    });

}


function onDelete(fid) {

    Swal.fire({
        title: 'Are you sure?',
        text: 'You want to delete this furniture?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, Delete!'
    }).then((result) => {

        if (result.isConfirmed) {

            
            let getIndex = furnitureList.findIndex(
                furniture => furniture.fid === fid
            );

            
            if (getIndex === -1) return;

            
            furnitureList.splice(getIndex, 1);

        
            saveToLocalStorage();

            
            createTable(furnitureList);

            Swal.fire({
                title: 'Deleted!',
                text: 'Furniture deleted successfully!',
                icon: 'success'
            });

        }

    });

}



saveToLocalStorage();
createTable(furnitureList);

updateBtn.addEventListener('click', onhandleup);


furnitureForm.addEventListener('submit',onhandleadd)
