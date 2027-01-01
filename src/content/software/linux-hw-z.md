---
title: "Linux HW-Z"
alternative_to: ["CPU-Z", "GPU-Z"]
categories: ["Εργαλεία"]
website: "https://github.com/demosthenesk/Linux-HW-Z"
logo: "/images/opensource.png"
license: "MIT"
description: "Το Linux HW-Z συνδυάζει σε ένα παράθυρο ό,τι κάνουν στα Windows το CPU-Z και το GPU-Z, δύο δημοφιλή αλλά κλειστά εργαλεία που δεν υπάρχουν για Linux."
featured: false
---

Το Linux HW-Z συνδυάζει σε ένα παράθυρο ό,τι κάνουν στα Windows το CPU-Z και το GPU-Z, δύο δημοφιλή αλλά κλειστά εργαλεία που δεν υπάρχουν για Linux.

**Τι δείχνει:**
- **Επεξεργαστής:** όνομα, code name, τεχνολογία, οδηγίες, ρολόγια σε πραγματικό χρόνο, caches, ξεχωριστά P-cores και E-cores.
- **Μητρική και BIOS:** chipset, PCIe, UEFI και Secure Boot.
- **Μνήμη και SPD:** τύπος, κανάλια, slots και πίνακες timings JEDEC για DDR3, DDR4 και DDR5.
- **Κάρτα γραφικών (Intel, AMD, NVIDIA):** GPU, μνήμη, drivers, ρολόγια και υποστήριξη Vulkan, OpenGL, OpenCL, CUDA και VA-API.
- **Αισθητήρες:** ζωντανά γραφήματα για θερμοκρασίες, ρολόγια, φορτίο, κατανάλωση και ανεμιστήρες, με καταγραφή σε CSV.
- **Benchmark και stress test** για τον επεξεργαστή, με σύγκριση με προηγούμενες μετρήσεις.
- **Αναφορές** σε TXT/HTML, ανοιχτό και σκούρο θέμα.

**Γιατί είναι χρήσιμο:** βοηθά όποιον περνά από τα Windows στο Linux να βρει τα στοιχεία του υλικού του όπως τα ήξερε, χωρίς εντολές τερματικού. Διανέμεται ως ένα αρχείο AppImage χωρίς εγκατάσταση. Είναι γραμμένο σε Python και Qt 6, διαβάζει όλα τα στοιχεία από τα τυπικά interfaces του πυρήνα (/proc, /sys, DMI, hwmon, DRM) και δεν στέλνει δεδομένα πουθενά.
