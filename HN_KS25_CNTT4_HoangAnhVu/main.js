const listStaff = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    dob: "12/05/1990",
    email: "an.nguyen@company.vn",
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
  },
  {
    id: 2,
    name: "Trần Thị Bích",
    dob: "23/08/1995",
    email: "bich.tran@company.vn",
    address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
  },
  {
    id: 3,
    name: "Lê Minh Cường",
    dob: "03/11/1988",
    email: "cuong.le@company.vn",
    address: "78 Trần Phú, Hải Châu, Đà Nẵng",
  },
  {
    id: 4,
    name: "Phạm Thị Dung",
    dob: "17/02/1993",
    email: "dung.pham@company.vn",
    address: "23 Lê Lợi, Vũng Tàu",
  },
  {
    id: 5,
    name: "Hoàng Văn Em",
    dob: "09/07/1997",
    email: "em.hoang@company.vn",
    address: "56 Điện Biên Phủ, Bình Thạnh, TP. HCM",
  },
  {
    id: 6,
    name: "Vũ Thị Phương",
    dob: "30/12/1991",
    email: "phuong.vu@company.vn",
    address: "9 Pasteur, Quận 3, TP. HCM",
  },
  {
    id: 7,
    name: "Đặng Quang Huy",
    dob: "14/04/1999",
    email: "huy.dang@company.vn",
    address: "34 Lê Văn Lương, Thanh Xuân, Hà Nội",
  },
];

let tbodyElement = document.getElementById("tableBody");
let pageInfoElement = document.getElementById("pageInfo");
let emptystaffteElement = document.getElementById("emptystaffte");
// let formAddElement = document.getElementById("form-body");
let inputNameElement = document.getElementById("inputName");
let inputDobElement = document.getElementById("inputDob");
let inputEmailElement = document.getElementById("inputEmail");
let inputAddressElement = document.getElementById("inputAddress");
let formTitle = document.getElementById("formTitle");
let btnSubmit = document.getElementById("btnSubmit");

// Save localStorage
const saveToLocal = () => {
  localStorage.setItem("listStaff", JSON.stringify(listStaff));
};

const list = JSON.parse(sessionStorage.getItem("listStaff"));
// render
const renderList = () => {
  tbodyElement.innerHTML = "";
  listStaff.forEach((staffff) => {
    tbodyElement.innerHTML += `
    <tr id="row-NVMN2GOVDBY3X">
                <td>${staffff.id}</td>
                <td class="td-name">${staffff.name}</td>
                <td>${staffff.dob}</td>
                <td class="td-email">${staffff.email}</td>
                <td>${staffff.address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick ="editstaffff(${staffff.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete"  onclick ="deletestaffff(${staffff.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>
    `;
  });
  if (listStaff === "") {
    emptystaffteElement.innerHTML = "";
    let emptystaffte = () => {
      emptystaffteElement.innerHTML += `<div id="emptystaffte" class="empty-staffte" style="display: none">
            <div class="empty-icon">🗂️</div>
            <p>Chưa có nhân viên nào. Hãy thêm nhân viên đầu tiên!</p>
          </div>
        </div>`;
    };
    emptystaffte();
  }
};
renderList(list);

// add staffff
const addList = () => {
  let newstaffff = {
    id: listStaff.length + 1,
    name: inputNameElement.value,
    dob: inputDobElement.value,
    email: inputEmailElement.value,
    address: inputAddressElement.value,
  };
  listStaff.push(newstaffff);

  saveToLocal();
  renderList(list);
  alert("Thêm nhân viên thành công");
  // reset form về trạng thái ban đầu
  inputNameElement.value = "";
  inputDobElement.value = "";
  inputAddressElement.value = "";
  inputEmailElement.value = "";
};
// cập nhật nhân viên
let editstaffff = (id) => {
  let findstaffff = listStaff.find((staffff) => staffff.id === id);
  if (!findstaffff) return;

  inputNameElement.value = findstaffff.name;
  inputEmailElement.value = findstaffff.email;
  inputDobElement.value = findstaffff.dob;
  inputAddressElement.value = findstaffff.address;

  formTitle.textContent = "Cập nhật nhân viên";
  btnSubmit.textContent = "Lưu thay đổi";
};

// xóa nhân viên
let deletestaffff = (id) => {
  let findId = listStaff.findIndex((staff) => staff.id === id);

  let confirmDelete = confirm("bạn có muốn xóa không");
  if (confirmDelete) {
    listStaff.splice(findId, 1);

    renderList();
  } else {
    return;
  }
};
