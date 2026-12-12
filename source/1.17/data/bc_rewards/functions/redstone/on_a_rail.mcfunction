execute if score reward bac_settings matches 1 run give @s minecraft:rail 16
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +16 ","extra":[{"text":"方块.minecraft.rail"}]}
scoreboard players add @s bac_advancements 1
