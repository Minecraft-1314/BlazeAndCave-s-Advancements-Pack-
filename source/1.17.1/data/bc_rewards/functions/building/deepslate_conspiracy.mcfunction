execute if score reward bac_settings matches 1 run give @s minecraft:deepslate 64
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +64 ","extra":[{"text":"方块.minecraft.deepslate"}]}
scoreboard players add @s bac_advancements 1