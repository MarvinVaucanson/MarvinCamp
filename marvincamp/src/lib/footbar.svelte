<script>
  import Deezer from "./Deezer.svelte";


    const backgroundImage = "/src/assets/berth.png"
    const now = new Date()
    const time = now.toLocaleString('fr-FR', {hour: '2-digit', minute: '2-digit'})
    const date = now.toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
</script>

<footer class="backdrop-blur-sm relative flex items-center justify-between px-5 p-1 border rounded-s border-gray-300/50">

    <div class="flex items-center gap-3">
        <div class="p-1">
            <img class="w-10 h-10 rounded-base" src="{backgroundImage}" alt="Turtle Menu">
        </div>
        <div class="text-green-50 text-center">
            Baptiste Rousselot @ 2026 - All right reserved
        </div>
    </div>

    <div class="text-green-50 text-right flex">
        <!-- <Deezer></Deezer> -->
        <div>
            <div>{time}</div>
            <div>{date}</div>
        </div>
    </div>
</footer>