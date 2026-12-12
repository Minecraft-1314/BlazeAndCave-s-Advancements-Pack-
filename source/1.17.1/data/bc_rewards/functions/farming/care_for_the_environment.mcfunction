execute if score reward bac_settings matches 1 run give @s minecraft:oak_sapling 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"block.minecraft.oak_sapling"}]}
scoreboard players add @s bac_advancements 1
