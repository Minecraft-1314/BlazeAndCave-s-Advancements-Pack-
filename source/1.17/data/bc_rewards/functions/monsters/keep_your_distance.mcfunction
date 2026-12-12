execute if score reward bac_settings matches 1 run give @s minecraft:gunpowder 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"item.minecraft.火药"}]}
scoreboard players add @s bac_advancements 1
