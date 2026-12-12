execute if score reward bac_settings matches 1 run give @s minecraft:redstone_torch 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"block.minecraft.redstone_torch"}]}
scoreboard players add @s bac_advancements 1
