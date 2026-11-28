/* Hamza Makloul card: "Save contact" builds a vCard 3.0 file in the browser. */
(() => {
    const CONTACT = {
        first: "Hamza",
        last: "Makloul",
        title: "Full-stack Developer",
        // Fill these in to include them in the saved contact. Empty values are left out.
        phone: "",
        email: "makloulh@gmail.com",
        urls: [
            "http://makloulh.com",
            "https://github.com/makloulh",
            "https://www.linkedin.com/in/makloulh",
        ],
    };

    // RFC 2426 escaping for text values.
    const escapeText = (value) =>
        String(value)
            .replace(/\\/g, "\\\\")
            .replace(/;/g, "\\;")
            .replace(/,/g, "\\,")
            .replace(/\r?\n/g, "\\n");

    function buildVCard(c) {
        const lines = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            `N:${escapeText(c.last)};${escapeText(c.first)};;;`,
            `FN:${escapeText(`${c.first} ${c.last}`)}`,
            `TITLE:${escapeText(c.title)}`,
            ...(c.phone ? [`TEL;TYPE=CELL:${c.phone}`] : []),
            ...(c.email ? [`EMAIL;TYPE=INTERNET:${escapeText(c.email)}`] : []),
            ...c.urls.map((url) => `URL:${url}`),
            "END:VCARD",
        ];
        return lines.join("\r\n") + "\r\n";
    }

    function saveContact() {
        const blob = new Blob([buildVCard(CONTACT)], { type: "text/vcard;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "hamza-makloul.vcf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    document.getElementById("save-contact")?.addEventListener("click", saveContact);
})();
