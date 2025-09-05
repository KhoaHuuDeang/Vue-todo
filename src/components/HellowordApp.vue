<template>
    <div v-html="`<b>${message}</b>`"></div>
</template>

<script>
export default ({
    name : "HellowordApp",
    data() {
        return {
            message: 'Hello World'
        }
        
    },
})
</script>
