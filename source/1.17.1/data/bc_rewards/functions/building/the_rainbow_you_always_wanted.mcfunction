execute if score reward bac_settings matches 1 run give @s minecraft:sand 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"方块.minecraft.沙子"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:gravel 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"方块.minecraft.砾石"}]}
scoreboard players add @s bac_advancements 1
