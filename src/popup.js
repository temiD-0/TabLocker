//A check for javascript success/failure
const popheader = document.getElementById("test");
popheader.textContent = "Welcome User";
let numOfSelect = 0;

async function showList() {
	let snapshots = await chrome.storage.local.get("List");
	let list = snapshots.List;

	//if no tab has been added yet
	if (list === undefined) {
		list = [];
	}

	 
	document.getElementById("snapshotlist").innerHTML = "";

	//showing list 
	for (let i = 0; i < list.length; i++) {
		document.getElementById("snapshotlist").innerHTML
			+= "<li>" + list[i].snapshotname + "  Date: " + new Date (list[i].timeCreated).toLocaleDateString() + "</li>";
	}
}
	
showList();

async function getAllTabs() {
	let queryOptions = { currentWindow: true };
	let tabs = await chrome.tabs.query(queryOptions);
	
	//returning a new array with just the title and url features from tabs query
	return tabs.map(tab => ({
		name: tab.title,
    		url: tab.url
  	}));
}


async function createSnapshot(name) {

	let tabsList = await getAllTabs();
	return { 
		snapshotname: name,
		timeCreated: Date.now(),
		tabData: tabsList
		
	};
	
}

async function addSnapshot (snapshot) {
	let snapshots = await chrome.storage.local.get("List");
	let list = snapshots.List;
	
	//if no tab has been added yet
	if (list === undefined) {
		list = [];
	}
	
	//creation or addition concerning storage
	list.push(snapshot);
	console.log(list);
	await chrome.storage.local.set({ List: list });
	
	for (let i = 0; i < list.length; i ++) {
		console.log(list[i]);
	}
}

document.getElementById("snapshotlist").onclick = (event) => {
	let named = document.getElementById("snapshotlist").children;
	
	//highlights the selected snapshot red
	for (let i = 0; i < named.length; i++) {
		if (named[i] === event.target) {
			named[i].classList.add("selected");
			numOfSelect = i;
			
			//makes the buttons visible at bottom now 
			document.getElementById("restore").style.display = "inline-block";
			document.getElementById("remove").style.display = "inline-block";
		} else {
			named[i].classList.remove("selected");
		}
	} 
}


document.getElementById("restore").onclick = async () => {
	let snapshots = await chrome.storage.local.get("List");
	let list = snapshots.List;
	
	//opening each tab in snapshot
	for (let i = 0; i < list[numOfSelect].tabData.length; i++) {
		chrome.tabs.create({ url: list[numOfSelect].tabData[i].url });
	}
}

document.getElementById("remove").onclick = async () => {
	let snapshots = await chrome.storage.local.get("List");
	let list = snapshots.List;

	//making a new list excluding the selected snapshot
	let newList = [];
	for (let i = 0; i < list.length; i++) {
		if (i !== numOfSelect) {
			newList.push(list[i]);
		}
	}

	await chrome.storage.local.set({ List: newList });
	await showList();

	//hiding buttons to make it look like the blank popup
	document.getElementById("restore").style.display = "none";
	document.getElementById("remove").style.display = "none";
}

document.getElementById("save").onclick  = async (event) => {
	event.preventDefault(); 
	let sname = document.getElementById("snapname").value;
	if (!(sname === "")) {

		let snapshot = await createSnapshot(sname);
		await addSnapshot(snapshot);
		await showList();
		const popheader = document.getElementById("test");
		popheader.textContent = "Snapshot succesfully saved"; 

	} else {
	
		let popheader = document.getElementById("test");
		popheader.textContent = "Please enter a valid name";

	}

}
