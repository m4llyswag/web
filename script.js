const catalogData = {
    name: "Каталог товаров",
    expanded: true,
    children: [
        {
            name: "Мойки",
            expanded: true,
            children: [
                {
                    name: "Ulgran",
                    expanded: true,
                    children: [
                        { name: "Smth" },
                        { name: "Smth" }
                    ]
                },
                { name: "Vigro Mramor" },
                {
                    name: "Handmade",
                    expanded: true,
                    children: [
                        { name: "Smth" },
                        { name: "Smth" }
                    ]
                },
                { name: "Vigro Glass" }
            ]
        },
        {
            name: "Фильтры",
            expanded: true,
            children: [
                {
                    name: "Ulgran",
                    expanded: true,
                    children: [
                        { name: "Smth" },
                        { name: "Smth" }
                    ]
                },
                { name: "Vigro Mramor" }
            ]
        }
    ]
};

const tree = document.querySelector("#catalog-tree");
let nextListId = 0;

function createMenuItem(item) {
    const children = Array.isArray(item.children) ? item.children : [];
    const hasChildren = children.length > 0;
    const isExpanded = hasChildren && item.expanded === true;

    const listItem = document.createElement("li");
    listItem.classList.add("tree__item");

    if (hasChildren) {
        listItem.classList.add("tree__item--branch");

        if (isExpanded) {
            listItem.classList.add("is-open");
        }
    } else {
        listItem.classList.add("tree__item--leaf");
    }

    const row = document.createElement(hasChildren ? "button" : "div");
    row.classList.add("tree__row");

    if (hasChildren) {
        row.type = "button";
        row.classList.add("tree__row--branch");
        row.setAttribute("data-tree-toggle", "");
        row.setAttribute("aria-expanded", String(isExpanded));
    } else {
        row.classList.add("tree__row--leaf");
    }

    const chevron = document.createElement("span");
    chevron.classList.add("tree__chevron");
    chevron.setAttribute("aria-hidden", "true");

    if (!hasChildren) {
        chevron.classList.add("tree__chevron--spacer");
    }

    const folder = document.createElement("span");
    folder.classList.add("tree__folder");
    folder.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.classList.add("tree__label");
    label.textContent = item.name;

    row.append(chevron, folder, label);
    listItem.append(row);

    if (hasChildren) {
        const childrenList = document.createElement("ul");
        childrenList.classList.add("tree__children");
        childrenList.id = "tree-children-" + nextListId;
        nextListId += 1;

        row.setAttribute("aria-controls", childrenList.id);

        for (const child of children) {
            childrenList.append(createMenuItem(child));
        }

        listItem.append(childrenList);
    }

    return listItem;
}

const menuList = document.createElement("ul");
menuList.classList.add("tree__list");
menuList.append(createMenuItem(catalogData));
tree.append(menuList);

tree.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
        return;
    }

    const toggle = target.closest("[data-tree-toggle]");

    if (!toggle || !tree.contains(toggle)) {
        return;
    }

    const item = toggle.closest(".tree__item--branch");

    if (!item) {
        return;
    }

    const isOpen = item.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
});
